interface demoProps {
  name?: string
}

function DemoTest(props: demoProps) {
  return (
    <div>
      {`Hello ${props.name}`}
    </div>
  )
}
export default DemoTest;