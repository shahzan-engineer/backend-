//bson data kya hota hai 
import mongoose  , {Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const VideoSchema = new Schema(
    {


        videoFile : {
            type : String , //cloud se url le lenge
            required : true ,
            unique : true
        } ,
      
        thumbnail : {
            type :String , 
            required : true , 
         

        } ,
      
        owner : {
            type : Schema.Types.ObjectId ,
            ref : "User" ,
            required : true
        } , 

        title : {
            type : String , 
            required : true ,
            
        } ,
        
        description : {
            type  : String ,
            required :true ,

        } ,
        
        duration : {
            type :Number ,
            required : true
        }
        ,
        views : {

            type :Number , 
            required : true ,
            default : 0

        },
        
        isPublished : {
            type : Boolean ,
            default : true
        
        },



    },
    {
        timestamps : true
    }
 )


export const Video = mongoose.model("Video" , VideoSchema)