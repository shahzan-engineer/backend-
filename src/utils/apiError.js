class apiError extends Error {

    constructor(errorStatus,
        errorCode,
        message,
        stack = "",
        errors = []
    ) {


        /// zara class error ke baar me padhna to kya kya deta hai ye construcotor

        //class wala dekhna zara to youtube leture zaroori hai kafi 

        //this.data padhna hai 

        super(message)
        this.errorCode = errorCode
        this.stack = stack 
        this.errorStatus =errorStatus
        this.message = message
        this.data = null
        this.success = false
        this.errors = errors

        // if(stack) {

        // avpid for now
        //     this.stack = stack

        // } else {

        //     Error.captureStackTrace(this , this.constructor)

        // }
         




    }

}

export default apiError;