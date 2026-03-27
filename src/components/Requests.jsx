import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeRequests } from "../utils/requestSlice";
import BASE_URL from "../utils/constants";

const Requests = () => {
  const dispatch = useDispatch();
  //   const requests = useSelector((store) => store.requests);
  const requests = [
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

  const fetchRequests = async () => {
    try {
      const requests = await axios.get(BASE_URL + "/requests", {
        withCredentials: true,
      });
      if (requests) {
        dispatch(setRequests(requests.data));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const reviewRequest = async (action, requestId) => {
    try {
    //   await axios.post(BASE_URL + `/requests/${requestId}/${action}`, null, {
    //     withCredentials: true,
    //   });
      dispatch(removeRequests(requestId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="text-center my-10">
      <h1 className="font-bold text-3xl">Connection Requests</h1>
      {requests.map((request) => {
        return (
          <div
            key={request.id}
            className=" flex justify-between items-center m-4 p-4 rounded-lg bg-base-300 w-3/4 mx-auto"
          >
            <div>
              <img
                src={request.photoUrl}
                className="w-20 h-20 mx-auto rounded-full"
                alt="image"
              />
            </div>
            <div className="ml-4">
              <h1 className="text-xl font-bold">{request.firstName}</h1>
              <p>{request.about}</p>
            </div>
            <div>
              <button
                className="btn btn-primary mx-2"
                onClick={() => reviewRequest("reject", request.id)}
              >
                Reject
              </button>
              <button
                className="btn btn-secondary mx-2"
                onClick={() => reviewRequest("accept", request.id)}
              >
                Accept
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default Requests;
