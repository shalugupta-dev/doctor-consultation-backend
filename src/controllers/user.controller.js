const prisma = require("../config/prisma");


const getProfile = async(req,res)=>{

    try{

        const user = await prisma.user.findUnique({

            where:{
                id:req.user.id
            },

            select:{
                id:true,
                name:true,
                email:true,
                role:true,
                createdAt:true
            }

        });


        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }


        res.json({
            user
        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Server error"
        });

    }

};


module.exports={
    getProfile
};