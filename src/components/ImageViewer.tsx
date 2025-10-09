import { Image, ImageSourcePropType, StyleSheet } from "react-native";

type Props = {
  imgSource: ImageSourcePropType;
  selectedImage?: string;
};

export default function ImageViewer({ imgSource, selectedImage }: Props) {
  const imageSource = selectedImage ? { uri: selectedImage } : imgSource;

  return (
    <Image
      source={imageSource}
      style={styles.image}
      className="border-none"
    />
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: "white",
    minWidth: 360,
    width: "100%",
    height: 400,
  },
});
