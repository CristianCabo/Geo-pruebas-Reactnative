import { StyleSheet, Text, View } from "react-native";
import MapView, {Marker} from "react-native-maps"

export default function CustomMap(){

return(
  <View style={styles.container}>
    <Text style={styles.title}> Mi Ubicacion</Text>
    <View style={styles.mapCotainer}>
      <MapView style={styles.map}
      initialRegion={
        {
          latitude: -38.0055,
          longitude: -57.5426,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }
      }
      >

        <Marker
        coordinate={
          {
          latitude: -38.0055,
          longitude: -57.5426,
          }
        }
        title="mi ubicacion"
        />
      </MapView>
    </View>

  </View>
)
}


const styles = StyleSheet.create({

  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",

  },
  title:{
    fontSize:24,
    fontWeight: "bold",
    marginBottom: 20,

  },
  mapCotainer:{
    width:"90%",
    height: 300,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 5,
    backgroundColor: "#eee",
  },
  map:{
    width: "100%",
    height: "100%"

  }
})