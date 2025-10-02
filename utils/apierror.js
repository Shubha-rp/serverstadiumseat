class AppError extends Error
{
  constructor(message,Code)
  {
    super(message);
    this.statusCode=Code
    this.status="fail"
    this.isOperational=true
    Error.captureStackTrace(this,this.constructor);
  }
}

module.exports=AppError