import { FiChevronDown, FiChevronRight, FiFolderPlus, FiFilePlus, FiTrash2 } from "react-icons/fi";
import { useState } from "react";

const FileAndFolder = ({ data, onAdd, onRemove }) => {
  const [collapsed, setCollapsed] = useState({});
  console.log(data);

  const toggleFolder = (id) => {
    setCollapsed((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div>
      {data.map((item) => (
        <div key={item.id} className="ff-indent">
          {item.isFolder ? (
            <>
              {/* Folder Row */}
              <div className="ff-row">
                {/* Expand / Collapse */}
                {collapsed[item.id] ? (
                  <FiChevronRight
                    className="ff-icon"
                    onClick={() => toggleFolder(item.id)}
                  />
                ) : (
                  <FiChevronDown
                    className="ff-icon"
                    onClick={() => toggleFolder(item.id)}
                  />
                )}

                <span>{item.name}</span>

                {/* Add Folder */}
                <FiFolderPlus
                  size={14}
                  className="ff-icon"
                  onClick={() => onAdd(item.id, true)}
                  data-testid={`add-folder-${item.id}`}
                />

                {/* Add File */}
                <FiFilePlus
                  size={14}
                  className="ff-icon"
                  onClick={() => onAdd(item.id, false)}
                  data-testid={`add-file-${item.id}`}
                />

                {/* Delete */}
                <FiTrash2
                  size={14}
                  className="ff-icon"
                  onClick={() => onRemove(item.id)}
                />
              </div>

              {/* Recursive Children */}
              {!collapsed[item.id] && item.children && (
                <FileAndFolder
                  data={item.children}
                  onAdd={onAdd}
                  onRemove={onRemove}
                />
              )}
            </>
          ) : (
            /* File Row */
            <div className="ff-row">
              <span>{item.name}</span>
              <FiTrash2
                size={14}
                className="ff-icon"
                onClick={() => onRemove(item.id)}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FileAndFolder;
