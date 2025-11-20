import {useContext} from "react";
import {MusicPlayerContext} from "./MusicPlayerContext.jsx";

export const useMusic = () => {
    const contextValue = useContext(MusicPlayerContext);
    if (!contextValue) {
        throw new Error("useMusic must be used inside of MusicPlayerProvider");
    }

    return contextValue;
};