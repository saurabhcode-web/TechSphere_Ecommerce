import { createContext, useState } from "react";
import { addWatchList } from "./WatchList.js";
export const WatchListContext = createContext();


const WatchListProvider = ({ children }) => {

  const [watchList, setWatchList] = useState([]);
  
  const handleAddWatchList = (id) => {
  
    return addWatchList(id, watchList, setWatchList);
    
   
  };

  return (
    <WatchListContext.Provider value={{ watchList, setWatchList,handleAddWatchList }}>
      {children}
    </WatchListContext.Provider>
  );
};

export default WatchListProvider;
