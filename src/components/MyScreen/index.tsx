import "./MyScreen.css";
const MyScreen = () => {
  const fileList = ["html", "css", "javascript", "react"];
  return (
    <div className="myscreen-wrapper">
      <h2>my screen</h2>
      <div className="file-list">
        {fileList.map((file) => {
          return (
            <div className="file" key={file}>
              <img src="https://www.citypng.com/public/uploads/preview/mac-os-folder-computer-blue-icon-png-701751695035280rjq1eqw05k.png" />
              <p>{file}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyScreen;
