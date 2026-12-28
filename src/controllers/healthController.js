const gethealth=(req,res)=>{
    res.status(200).json({
        status: "ok",
    message: "Wallet API is healthy",
    time: new Date()
    })

}
module.exports = {gethealth};