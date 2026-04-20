export default function AnnouncementBar() {
  return (
    <div style={{ background: "#FBCFE8" }} className="text-center py-2.5 px-4 text-sm font-medium text-gray-800">
      🚚{" "}
      <span className="font-semibold" style={{ color: "#F43F5E" }}>Pan India Free Shipping</span>
      {" "}on all orders!&nbsp; | &nbsp;Free Home Eye Test&nbsp; | &nbsp;
      Use code{" "}
      <span className="font-bold" style={{ color: "#F43F5E" }}>OPTI20</span>
      {" "}for 20% OFF
    </div>
  );
}
