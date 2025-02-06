
import React from 'react'

const CustomButton = ({ children, className, onClick, style, disabled }) => {
    return (
        <button disabled={disabled} className={className} style={{ cursor: "pointer", padding: "10px 15px", borderRadius: "8px", borderWidth: "1px", fontFamily: "Montserrat-Medium", fontWeight: "500", outline: "none", borderStyle: "solid", ...style }} onClick={onClick}>
            {children}
        </button>
    )
}

export default CustomButton
