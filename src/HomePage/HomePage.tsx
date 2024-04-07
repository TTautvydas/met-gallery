import React, { useState, useEffect } from "react";
import { StyledImage } from "../StyledApp";
import axios from "axios";
import { StyledDivWrapper } from "./StyledHomepage";

interface Painting {
  objectID: number;
  accessionYear: number;
  primaryImage: string;
  artistDisplayName: string;
  title: string;
}

const HomePage: React.FC = () => {
  const [uniqueIdList, setUniqueIdList] = useState<Array<number>>([]);
  const [randomID, setRandomID] = useState<number | null>(null);
  const [paintingData, setPaintingData] = useState<Painting>({
    objectID: 0,
    accessionYear: 0,
    primaryImage: "",
    artistDisplayName: "",
    title: "",
  });

  // get all object IDs and save it to state
  useEffect(() => {
    axios
      .get(
        "https://collectionapi.metmuseum.org/public/collection/v1/objects?departmentIds=11"
      )
      .then(({ data }) => {
        setUniqueIdList(data.objectIDs);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [uniqueIdList]);

  // out of object IDs list get a random ID and save it to state
  useEffect(() => {
    if (uniqueIdList.length > 0 && randomID === null) {
      const randomIndex = Math.floor(Math.random() * uniqueIdList.length);
      const randomID = uniqueIdList[randomIndex];
      setRandomID(randomID);
      console.log(randomID);
    }
  }, [uniqueIdList, randomID]);

  useEffect(() => {
    if (randomID !== null) {
      axios
        .get(
          `https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomID}`
        )
        .then(({ data }) => {
          console.log(data);

          setPaintingData(data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [uniqueIdList, randomID]);

  //render object title, name, image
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
    </StyledDivWrapper>
  );
};

export default HomePage;
