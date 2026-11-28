import { createContext, useContext } from "react";

export type AppState = {
  /** true cuando la escena ya puede revelarse. */
  introDone: boolean;
  /** true mientras el texto de transición (ej. «Bienvenido») está en pantalla. */
  labelVisible: boolean;
};

export const AppContext = createContext<AppState>({ introDone: false, labelVisible: false });

export const useApp = () => useContext(AppContext);
