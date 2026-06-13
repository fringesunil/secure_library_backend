const { cloudinaryInstance } = require("../config/cloudinaryConfig");

const imageUpload = async(path)=>{
    try{
        const uploadresult =  await cloudinaryInstance.uploader.upload(path,{ resource_type: "raw",})
        return uploadresult.secure_url;
    }catch(e){
        next(e)
    }
}

module.exports={imageUpload}