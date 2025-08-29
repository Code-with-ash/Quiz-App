export async function getServerSideProps() {
  const randomNum = Math.floor(Math.random() * 29) + 1;
  return randomNum ;
}