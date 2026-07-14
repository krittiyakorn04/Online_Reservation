const renderError = (code,message)=>{
    // class ปั้มพิมพืเขียวเออเร่อ
    const error = new Error(message) 
    error.statusCode = code

    throw error
}


module.exports = renderError
