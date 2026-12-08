// function ArrayVisualizer({ array, activeIndices = [] }) {
//   const maxValue = Math.max(...array, 1)

//   return (
//     <div className="visualizer">
//       {array.map((value, index) => {
//         const isActive = activeIndices.includes(index)

//         return (
//           <div
//             key={index}
//             className={`bar ${isActive ? 'active' : ''}`}
//             style={{
//               height: `${(value / maxValue) * 100}%`,
//             }}
//           >
//             <span>{value}</span>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// export default ArrayVisualizer



function ArrayVisualizer({ arrays }) {
  return (
    <div className="arrays-container">
      {arrays.map((item, index) => (
        <div className="array-section" key={item.title || index}>
          <h3>{item.title}</h3>

          <div className="visualizer">
            {item.values.map((value, i) => {
              const isActive = item.activeIndices?.includes(i)

              return (
                <div
                  key={i}
                  className="bar"
                  style={{
                    height: `${(value / Math.max(...item.values, 1)) * 100}%`,
                    background: isActive
                      ? item.highlightColor || '#f59e0b'
                      : '#3b82f6'
                  }}
                >
                  <span>{value}</span>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ArrayVisualizer