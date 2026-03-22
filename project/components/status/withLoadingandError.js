import React from "react";
import LoadingState from "./LoadingState";
import ErrorState from "./errorState";

// WithLoadingandError idea by ChatGPT.

// Higher Order Component that displays loading or error state
const WithLoadingAndError = ({ 
  status, 
  errorMessage = "An error occurred. Please reload the application.", 
  children 
}) => {

  // Function to render content based on status
  const renderContent = () => {
    switch (status) {
      case "loading":
        return <LoadingState />;
      case "error":
        return <ErrorState message={errorMessage} />;
      default:
        return children;
    }
  };

  return (
    <>{renderContent()}</>
  );
};

export default WithLoadingAndError;