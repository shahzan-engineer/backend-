class apiResponse {

    //ye thoda api response aur api error padhna hai 
   
    constructor(statusCode , 
    message = "Successs" ,
    data
) {

    this.statusCode = statusCode
    this.data = data 
    this.success = statusCode > 400
    this.messaga = message
         
    



}
}

export {apiResponse}