import { useContext } from "react";
import { StateControlContext } from "store/state";

export const useStateControl = () => useContext(StateControlContext);
