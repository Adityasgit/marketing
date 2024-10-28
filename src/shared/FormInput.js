import React from "react";

const Input = ({
    children,
    type = "text",
    padding = "10px 24px",
    width = "100%",
    margin = "0 0 1rem 0",
    bgColor = "white",
    color = "black",
    onChange,
    name,
    className,
    value,
    error
}) => {

    if (type === "text-area") {
        return <div>
            {name && <p className="f-s-16 grey-808 input-name">{name}</p>}
            <textarea
                type={type}
                placeholder={children}
                onChange={onChange}
                value={value}
                rows={3}
                className={"rounded-sm input textarea " + (className ? " " + className : "")}
                style={{
                    padding: padding,
                    width: width,
                    margin: margin,
                    backgroundColor: bgColor,
                    color: color,
                    borderStyle: "solid",
                    border: "none",
                }}
            />
            {error && error}
        </div>
    }
    return (
        <div>
            {name && <p className="f-s-16 grey-808 input-name">{name}</p>}
            <input
                type={type}
                placeholder={children}
                onChange={onChange}
                value={value}
                className={"rounded-sm input " + (className ? " " + className : "")}
                style={{
                    padding: padding,
                    width: width,
                    margin: margin,
                    backgroundColor: bgColor,
                    color: color,
                    borderStyle: "solid",
                    border: "none",
                }}
            />
            {error && error}
        </div>
    );
};

export default Input;
