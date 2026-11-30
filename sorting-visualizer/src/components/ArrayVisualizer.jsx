function ArrayVisualizer({ array, activeIndices = [] }) {
  const maxValue = Math.max(...array, 1)

  return (
    <div className="visualizer">
      {array.map((value, index) => {
        const isActive = activeIndices.includes(index)

        return (
          <div
            key={index}
            className={`bar ${isActive ? 'active' : ''}`}
            style={{
              height: `${(value / maxValue) * 100}%`,
            }}
          >
            <span>{value}</span>
          </div>
        )
      })}
    </div>
  )
}

export default ArrayVisualizer