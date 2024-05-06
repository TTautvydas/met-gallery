import React, { useState, useEffect } from "react";
import axios from "axios";
import { StyledDivWrapper, StyledImage } from "./StyledHomepage";
import Loader from "../../components/Loader";
import { SelectionList } from "../../components/SelectionList";

interface Painting {
  objectID: number;
  accessionYear: number;
  primaryImage: string;
  artistDisplayName: string;
  title: string;
}

const HomePage: React.FC = () => {
  // const [uniqueIdList, setUniqueIdList] = useState<Array<number>>([]);
  // const [randomID, setRandomID] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [artistsNames, setArtistsNames] = useState<string[]>([]);
  const [paintingData, setPaintingData] = useState<Painting>({
    objectID: 0,
    accessionYear: 0,
    primaryImage: "",
    artistDisplayName: "",
    title: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        //Fetch object IDs
        const response = await axios.get(
          "https://collectionapi.metmuseum.org/public/collection/v1/objects?departmentIds=11"
        );
        const uniqueIdList = response.data.objectIDs;

        // Select three randomIDs. randomID1 will always be the right answer in the quiz
        const selectedIDs = new Set();

        while (selectedIDs.size < 3) {
          const randomIndex = Math.floor(Math.random() * uniqueIdList.length);
          const randomID = uniqueIdList[randomIndex];
          selectedIDs.add(randomID);
        }

        const [randomID1, randomID2, randomID3] = Array.from(selectedIDs);
        console.log(randomID1, randomID2, randomID3);

        // Fetch painting data using the random ID:
        const [response1, response2, response3] = await Promise.all([
          axios.get<Painting>(
            `https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomID1}`
          ),
          axios.get<Painting>(
            `https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomID2}`
          ),
          axios.get<Painting>(
            `https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomID3}`
          ),
        ]);

        const artistsNames = [
          response1.data.artistDisplayName,
          response2.data.artistDisplayName,
          response3.data.artistDisplayName,
        ];
        setArtistsNames(artistsNames);
        setPaintingData(response1.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const validateSelection = (selectedName: string) => {
    if (selectedName === artistsNames[0]) {
      console.log("Correct answer");
    } else {
      console.log("Incorrect answer");
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <StyledDivWrapper>
      <h1>ID: {paintingData.objectID}</h1>
      {paintingData && (
        <>
          <h2>Title: {paintingData.title}</h2>
          <h3>Artist: {paintingData.artistDisplayName}</h3>
        </>
      )}
      {paintingData.primaryImage && (
        <StyledImage src={paintingData.primaryImage} alt="Primary image" />
      )}
      <SelectionList options={artistsNames} onSelect={validateSelection} />
    </StyledDivWrapper>
  );
};

export default HomePage;
