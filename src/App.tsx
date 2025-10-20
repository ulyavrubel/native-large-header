import "react-native-reanimated";
import { NavigationContainer } from "@react-navigation/native";
import type * as React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import {
	createNativeStackNavigator,
	type NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

type RootStackParamList = {
	Root: undefined;
	ItemScreen: { title: string };
	SubItemScreen: { title: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const screenOptions = {
	headerLargeTitle: true,
	headerLargeStyle: { backgroundColor: "transparent" },
	headerTransparent: true, // this
};

export function App() {
	return (
		<NavigationContainer>
			<Stack.Navigator initialRouteName="Root" screenOptions={screenOptions}>
				<Stack.Screen
					name="Root"
					component={HomeScreen}
					options={{ headerShown: false }}
				/>
				<Stack.Screen
					name="ItemScreen"
					component={ItemScreen}
					options={({ route }) => ({
						title: route.params.title,
					})}
				/>
				<Stack.Screen
					name="SubItemScreen"
					component={SubItemScreen}
					options={({ route }) => ({
						title: route.params.title,
					})}
				/>
			</Stack.Navigator>
		</NavigationContainer>
	);
}

interface ScreenProps {
	navigation: NativeStackNavigationProp<RootStackParamList>;
}

const HomeScreen: React.FC<ScreenProps> = (props) => {
	const { navigation } = props;

	return (
		<SafeAreaView style={{ flex: 1 }}>
			<ScrollView contentContainerStyle={{ padding: 16 }}>
				{Array.from({ length: 20 }, (_, i) => i).map((i) => (
					<View key={i}>
						<Pressable
							onPress={() =>
								navigation.navigate("ItemScreen", { title: `Item ${i}` })
							}
							style={{ height: 40 }}
						>
							<Text>Item {i}</Text>
						</Pressable>
					</View>
				))}
			</ScrollView>
		</SafeAreaView>
	);
};

const ItemScreen: React.FC<ScreenProps> = (props) => {
	const { navigation } = props;

	return (
		<SafeAreaView style={{ flex: 1 }}>
			<ScrollView
				contentContainerStyle={{ height: 2000, marginTop: 138, padding: 16 }}
			>
				{Array.from({ length: 5 }, (_, i) => i).map((i) => (
					<View key={i}>
						<Pressable
							onPress={() =>
								navigation.navigate("SubItemScreen", { title: `Sub Item ${i}` })
							}
							style={{ height: 40 }}
						>
							<Text>Sub Item {i}</Text>
						</Pressable>
					</View>
				))}
			</ScrollView>
		</SafeAreaView>
	);
};

const SubItemScreen: React.FC = () => {
	return (
		<SafeAreaView style={{ flex: 1 }}>
			<ScrollView
				contentContainerStyle={{ height: 2000, marginTop: 138, padding: 16 }}
			>
				<View style={{ flex: 1 }}>
					<Text>Sub Item</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
};
