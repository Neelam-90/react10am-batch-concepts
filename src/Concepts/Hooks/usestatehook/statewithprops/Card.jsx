import "./card.css";

const Card = ({ user, deleteuser }) => {
  return (
    <div className="card">
      <div className="upper">
        <img id="im" src={user.avatar_url} alt="" />
        <div className="all">{user.type}</div>
        <center>
          <h1>{user.login}</h1>
        </center>
      </div>
      <div className="lower">
        <div className="left">
          <div className="x" id="j">
            id:{user.id}
          </div>
          <div className="x" id="a">
            {" "}
            view:{user.user_view_type}
          </div>
          <div className="x" id="s">
            node:{user.node_id}
          </div>
          <div className="x" id="m">
            sub:{user.subscriptions_url}
          </div>
        </div>
      </div>
      <center>
        <button className="delete" onClick={() => deleteuser(user.id)}>
          Delete
        </button>
      </center>
    </div>
  );
};
export default Card;
