
import Header from "../ui/Header";
import Footer from "../ui/Footer";

const MainLayout = ({ children }: {
    children : any
}) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

export default MainLayout;
