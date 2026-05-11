import { StyleSheet, Text, View } from "react-native";
import MapView, {Marker} from "react-native-maps"
import CustomMap from "./components/CustomMap/CustomMap";

export default function App(){

return(
  <View style={styles.container}>
      <Text style={styles.title}> Mi Ubicacion</Text>
      <CustomMap/>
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
  
})