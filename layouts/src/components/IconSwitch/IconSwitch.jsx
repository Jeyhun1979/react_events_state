import './IconSwitch.css';


export default function IconSwitch({ icon, onSwitch }) {
  return (
    <div className="icon-switch" onClick={onSwitch}>
      <span className="material-icons">{icon}</span>
    </div>
  );
}
