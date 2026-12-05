// handled by next, toh yaha koi class inherit nahi karni node se
class ApiResponse {
    constructor(statusCode,data,message = "Success"){
        this.statusCode = statusCode
        this.data = data
        this.message = message
        this.success = statusCode < 400
    }
}