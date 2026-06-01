import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
} from '@nestjs/common';

@Catch(Error)
export class BadRequestExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse();
    response
      .status(exception.getStatus())
      .json({
        statusCode: exception.getStatus(),
        message: exception.message,
        expiredAt: response.expiredAt,
        timestamp: new Date().toISOString(),
      });
  }
}
