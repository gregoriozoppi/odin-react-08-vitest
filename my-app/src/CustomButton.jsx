import React from "react";

const CustomButton = ({ onClick }) => {
    return (
        <button type="button" onClick={onClick}>
            Click Me
        </button>
    );
};

export default CustomButton;