import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Connections = () => {
  const dispatch = useDispatch();
  //   const connections = useSelector((store) => store.connections);
  const connections = [
    {
      id: "123",
      photoUrl: "https://tinder.com/static/tinder.png",
      firstName: "John Doe",
      about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      id: "1234",
      photoUrl: "https://tinder.com/static/tinder.png",
      firstName: "Jane Doe",
      about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
  ];

  const fetchConnections = async () => {
    try {
      const connections = await axios.get(BASE_URL + "/connections", {
        withCredentials: true,
      });
      if (connections) {
        dispatch(setConnections(connections.data));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  return (
    <div className="text-center my-10">
      <h1 className="text-2xl font-bold">Connections</h1>
      {connections.map((connection) => {
        return (
          <div key={connection.id} className="flex bg-gray-100 p-4 m-4 rounded-lg w-1/2 mx-auto">
            <div>
              <img
                src={connection.photoUrl}
                className="w-20 h-20 mx-auto rounded-full"
                alt="image"
              />
            </div>
            <div className="ml-4">
              <h1 className="text-xl font-bold">{connection.firstName}</h1>
              <p>{connection.about}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default Connections;
