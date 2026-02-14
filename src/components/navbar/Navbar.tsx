import "./navbar.scss";
import {
  FaSearch,
  FaTh,
  FaExpand,
  FaBell,
  FaCog,
  FaBox
} from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <FaBox />
        <span>Admin</span>
      </div>
      <div className="icons">
  <FaSearch className="icon" />

  <FaTh className="icon" />

  <FaExpand className="icon" />

  <div className="notification">
    <FaBell />
    <span>1</span>
  </div>

  <div className="user">
    <img
      src="https://images.pexels.com/photos/11038549/pexels-photo-11038549.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load"
      alt="User Avatar"
    />
    <span>Mrityunjay</span>
  </div>

  <FaCog className="icon" />
</div>

    </div>
  );
};

export default Navbar;
