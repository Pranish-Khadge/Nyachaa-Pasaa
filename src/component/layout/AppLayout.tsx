import Navbar from "../Navigation/Navbar";
import Footer from "../sections/footer";

interface AppLayoutChildren {
  children: React.ReactNode;
}
const AppLayout = ({ children }: AppLayoutChildren) => {
  return (
    <>
      <div className="flex flex-col min-h-screen max-w-[1580px] min-h-[800px]text-center mx-auto overflow-x-hidden">
        <div>
          <Navbar />
        </div>
        <div className="flex-1">{children}</div>
        <div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default AppLayout;
