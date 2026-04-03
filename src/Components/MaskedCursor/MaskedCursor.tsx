import { useEffect, useState } from "react";
import "./maskedcursor.css";
import { motion } from "motion/react";

const MaskedCursor = () => {
    // define cursor coordinates
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // define if mouse is hovered on element
    const [isHovered, setIsHovered] = useState(false);

    // define location of mouse
    useEffect(() => {
        const setFromEvent = (e: any) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", setFromEvent);

        return () => {
            window.removeEventListener("mousemove", setFromEvent);
        };
    }, []);

    const size = isHovered ? "200" : "30";
    const numberedSize = Number(size)

    return (
        <div className="container">
            <motion.div
                className="mask"
                animate={{
                    maskPosition: `${mousePosition.x - numberedSize / 2}px ${
                        mousePosition.y - numberedSize / 2
                    }px`,
                    maskSize: `${size}px`,
                }}
                transition={{ ease: "backOut", duration: 0.4 }}
            >
                <h1
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    not <br /> found
                </h1>
            </motion.div>
            <div className="normal">
                <h1>
                    404 <br /> page
                </h1>
            </div>
        </div>
    );
};

export default MaskedCursor;