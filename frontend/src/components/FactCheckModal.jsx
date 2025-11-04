/*=============================================================================
 | Purpose:  THIS FUNCTION DEFINES A MODAL COMPONENT FOR DISPLAYING FACT-CHECK
 |           RESULTS TO THE USER. THE COMPONENT FETCHES FACT-CHECKING DATA
 |           USING THE useFactCheck HOOK BASED ON A GIVEN STORY PROP. IT PARSES
 |           THE RESULTING DATA AND PRESENTS IT IN A STRUCTURED FORMAT WITHIN
 |           THE MODAL, INCLUDING CLAIMS, SOURCES, ANALYSIS, AND BIAS.
 |
 | Input / Parameters:  THE FUNCTION TAKES A 'props' OBJECT AS INPUT, WITH AN
 |                      'open' PROPERTY INDICATING THE MODAL'S VISIBILITY AND
 |                      AN 'onClose' FUNCTION FOR HANDLING MODAL CLOSE EVENTS.
 |                      THE 'props.story' PROPERTY IS USED TO FETCH FACT-CHECKING
 |                      DATA.
 |   
 | Output / Returns:  THE FUNCTION RETURNS A MODAL COMPONENT THAT DISPLAYS
 |                    FACT-CHECKING RESULTS TO THE USER. THE MODAL WILL SHOW
 |                    A LOADING INDICATOR IF FACT-CHECKING DATA IS BEING
 |                    FETCHED, AND ONCE LOADED, IT WILL DISPLAY THE CLAIMS,
 |                    SOURCES, ANALYSIS, AND BIAS RELATED TO THE STORY.
 |
 *===========================================================================*/

import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import CircularProgress from "@mui/material/CircularProgress";
import useFactCheck from "../hooks/useFactCheck";

const FactCheckModal = (props) => {
  const { loading, result, error } = useFactCheck(props.story);
  const [displayResult, setDisplayResult] = useState([]);
  const [claims, setClaims] = useState([]);
  const [source, setSource] = useState();
  const [analysis, setAnalysis] = useState([]);
  const [bias, setBias] = useState();

  const stringParse = (geminiRes) => {
    if (geminiRes.startsWith("```")) {
      const cleanString = geminiRes.replace(/^```|```$/g, "");
      if (/^(json|JSON)/i.test(cleanString)) {
        try {
          const parsedStr = cleanString.replace(/^(json|JSON)\s*/, "");
          console.log(parsedStr);
          const jsonparsed = JSON.parse(parsedStr);
          // console.log(geminiRes);
          console.log(jsonparsed);
          setDisplayResult(geminiRes);
          setClaims(jsonparsed.claims);
          setSource(jsonparsed.credible_sources);
          setAnalysis(jsonparsed.analysis);
          setBias(jsonparsed.potential_biases);
        } catch (error) {
          console.log("error parsing JSON");
        }
      }
    } else {
      setDisplayResult(geminiRes);
    }
  };

  // function renderArrayWithSpaces(array) {
  //   return array.map((item, index, arr) => (
  //     <>
  //       {item}
  //       {index < arr.length - 1 && (
  //         <span style={{ marginRight: "10px" }}> </span>
  //       )}
  //     </>
  //   ));
  // }

  useEffect(() => {
    if (result) {
      stringParse(result);
    }
  }, [result]);

  // ...existing code...
  return (
    <Modal
      open={props.open}
      onClose={props.onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "90vw",
          maxWidth: 600,
          bgcolor: "background.paper",
          border: "2px solid #000",
          boxShadow: 24,
          p: 3,
          color: "text.primary",
          // prevent the outer box from growing past viewport
          maxHeight: "90vh",
          overflow: "hidden",
          borderRadius: 1,
        }}
      >
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography
              id="modal-modal-title"
              variant="h5"
              component="h2"
              sx={{ mb: 2 }}
              color="primary"
            >
              Fact Check Result
            </Typography>

            {/* scrollable content area */}
            <Box
              id="modal-modal-description"
              sx={{
                mt: 2,
                overflowY: "auto",
                // leave space for header/padding; adjust as needed
                maxHeight: "70vh",
                pr: 1, // allow room for scrollbar
              }}
            >
              <Typography variant="h6" sx={{ mt: 1 }}>
                Claims
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                {claims}
              </Typography>

              <Typography variant="h6" sx={{ mt: 1 }}>
                Sources
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                {source}
              </Typography>

              <Typography variant="h6" sx={{ mt: 1 }}>
                Analysis
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                {analysis}
              </Typography>

              <Typography variant="h6" sx={{ mt: 1 }}>
                Bias
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                {bias}
              </Typography>
            </Box>
          </>
        )}
      </Box>
    </Modal>
  );
// ...existing code...
};

export default FactCheckModal;
