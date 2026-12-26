import { Provider } from "react-redux";
import store from "../../store/store";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { CartFlyProvider } from "../../contexts/CartFlyContext";

const AppProviders = ({ children }) => {
  return (
    <CartFlyProvider>
      <Provider store={store}>
        <ThemeProvider>{children}</ThemeProvider>
      </Provider>
    </CartFlyProvider>
  );
};

export default AppProviders;
