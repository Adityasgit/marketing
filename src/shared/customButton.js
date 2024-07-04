"use client"
import React from 'react'

const CustomButton = ({ children, className, onClick }) => {
    return (
        <button className={className} style={{ cursor: "pointer", padding: "10px 15px", borderRadius: "8px", borderWidth: "1px", fontFamily: "Montserrat-Medium", fontWeight: "500" }} onClick={onClick}>
            {children}
        </button>
    )
}

export default CustomButton
