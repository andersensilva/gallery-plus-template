import Container from "../components/container";
import AlbumsFilters from "../context/albums/components/albums-filters";
import PhotosList from "../context/photos/components/photos-list";

export default function PageHome() {
  return (
    <>
      <Container>
        <AlbumsFilters 
          albums={[
            {id:"123", title:"album 1"},
            {id:"124", title:"album 2"},
            {id:"125", title:"album 3"},
          ]}
          className="mb-9" 
        />
        <PhotosList 
          photos={[
            {
              id: "123",
              title: "Olá mundo",
              imageId: "portrait-tower.png",
              albums:[
                {id:"123", title:"album 1"},
                {id:"124", title:"album 2"},
                {id:"125", title:"album 3"}
              ],
            },
            {
              id: "3523",
              title: "Olá mundo 2",
              imageId: "portrait-tower.png",
              albums:[
                {id:"123", title:"album 1"},
                {id:"124", title:"album 2"},
                {id:"125", title:"album 3"}
              ],
            }
          ]} loading={false} />
      </Container>
    </>
  )
}