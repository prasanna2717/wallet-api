const errorhandler = (err,req,res,next)=>{
console.error(err.message);
res.status(err.status|| 500).json({
    message:err.message|| "Internal Server Error"
})
};
module.exports = errorhandler