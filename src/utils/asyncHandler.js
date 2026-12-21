const asyncHandler = (requestHandler) => {

    (req , res , next) => {

        Promise.resolve(requestHandler(req , res , next )).catch((err)=>next(err)) 
        
        
        
    }

} 


export default asyncHandler;



// const asyncHandler = (fn) => async (res , req , next) =>  {
  
//     try {


//         await fn (req , res , next)


        
//     } catch (error) {
        
//         res.status (error.code || 402).json({
//             succes : false , 
//             message : error.message
//         })
   
   
//     }
// }
