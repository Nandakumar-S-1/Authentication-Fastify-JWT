const ACCESS_TOKEN_TTL = "15m";
const ACCESS_COOKIE_MAX_AGE = 15 * 60;
const REFRESH_TOKEN_TTL = "7d";
const REFRESH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60;

export function AuthController(authService) {
  return {
    signup: async (request, reply) => {
      const user = await authService.signup(request.body);
      return reply.code(201).send({
        success: true,
        message: "Account Created Succesfully",
        user,
      });
    },
    login: async (request, reply) => {
      const user = await authService.login(request.body);
      const accessToken = await reply.accessJwtSign(
        {
          sub: user.id.toString(),
          tokenUse: "access",
        },
        {
          expiresIn: ACCESS_TOKEN_TTL,
        },
      );
      const refreshToken = await reply.refreshJwtSign(
        {
          sub: user.id.toString(),
          tokenUse: "refresh",
        },
        {
        expiresIn: REFRESH_TOKEN_TTL,
        },
      );
      const cookieOptions = {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      };
      reply.setCookie("accessToken", accessToken, {
        ...cookieOptions,
        path: "/",
        maxAge: ACCESS_COOKIE_MAX_AGE,
      });
      reply.setCookie("refreshToken", refreshToken, {
        ...cookieOptions,
        path: "/api/auth",
        maxAge: REFRESH_COOKIE_MAX_AGE,
      });
      return reply.code(200).send({
        success: true,
        message: "Login successful",
        user,
      });
    },
    userDetails: async (request, reply) => {
      const user = await authService.getUserById(request.user.sub);
      if (!user) {
        return reply.code(401).send({
          success: false,
          message: "User no longer exist",
        });
      }
      return reply.code(200).send({
        success: true,
        user,
      });
    },
    refresh: async (request, reply) => {
      try {
        const payload = await request.refreshJwtVerify();
        if (payload.tokenUse !== "refresh") {
          return reply.code(401).send({
            success: false,
            message: "Invalid refresh token",
          });
        }
        const newAccessToken = await reply.accessJwtSign(
          {
            sub: payload.sub,
            tokenUse: "access",
          },
          {
            expiresIn: ACCESS_TOKEN_TTL,
          },
        );
        const cookieOptions = {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
        };
        reply.setCookie("accessToken", newAccessToken, {
          ...cookieOptions,
          path: "/",
          maxAge: ACCESS_COOKIE_MAX_AGE,
        });
        return reply.code(200).send({
            success:true,
            message:'Access Token Refreshed'
        })
      } catch {
        return reply.code(401).send({
            success: false,
            message: 'Refresh token expired or invalid. Please login again.'
        });
      }
    },
    logout: async (request, reply) => {
      reply.clearCookie("accessToken", {
        path: "/",
      });
      reply.clearCookie("refreshToken", {
        path: "/api/auth",
      });
      return reply.code(200).send({
        success: true,
        message: "Logged out successfully",
      });
    },
  };
}
