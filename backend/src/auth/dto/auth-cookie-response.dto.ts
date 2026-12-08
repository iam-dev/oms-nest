import { ApiProperty } from "@nestjs/swagger";
import { User } from "../../users/domain/user";

/**
 * Public body of POST /auth/refresh.
 *
 * The access and refresh tokens are delivered only as httpOnly cookies, so
 * they are deliberately absent here: echoing them in JSON would let any script
 * that observes the response read them, defeating the cookie's httpOnly flag.
 */
export class RefreshCookieResponseDto {
  @ApiProperty({ description: "Access token expiry, epoch milliseconds" })
  tokenExpires: number;
}

/**
 * Public body of POST /auth/email/login. Tokens are set as httpOnly cookies;
 * see RefreshCookieResponseDto.
 */
export class LoginCookieResponseDto extends RefreshCookieResponseDto {
  @ApiProperty({
    type: () => User,
  })
  user: User;
}
