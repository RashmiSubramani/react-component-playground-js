export function Comment({ data }) {
  return (
    <>
      {data.map((item, index) => (
        <div key={index} className="comments-item">
          <img
            src={`https://ui-avatars.com/api/?name=${item.username}&background=random`}
            alt={item.username}
            className="comments-avatar"
          />
          <div>
            <p className="comments-username">{item.username}</p>
            <p className="comments-text">{item.comment}</p>
            {item.replies && <Comment data={item.replies} />}
          </div>
        </div>
      ))}
    </>
  );
}
