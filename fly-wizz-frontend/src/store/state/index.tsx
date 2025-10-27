import {
  useMemo,
  useState,
  useCallback,
  createContext,
} from "react";

import {
  IStateControlContext,
  IStateControlProvider
} from "./interfaces";

export const StateControlContext = createContext<IStateControlContext>({} as IStateControlContext);

export const StateControlProvider = ({ children }: IStateControlProvider) => {
  const [state, setDefaultState] = useState({});

  const setState = useCallback((data: any) => {
    setDefaultState((prevState) => ({ ...prevState, ...data }));
  }, []);

  const value = useMemo(() => ({ state, setState }), [
    state,
    setState
  ]);

  return (
    <StateControlContext.Provider value={value}>
      {children}
    </StateControlContext.Provider>
  );
};
