import { formatDistanceToNowStrict } from "date-fns"
import { Image, StyleSheet, Text, View } from "react-native"
import posts from '../../assets/data/posts.json'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Post } from "../app/type";



type PostListItemProps = {
    post : Post
}

export default function PostListItem({post}:PostListItemProps) {


    return (
                <View style={{ paddingVertical: 10, paddingHorizontal: 15 }}>
            {/** Post Header */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
                <Image source={{ uri: post.group.image }} style={styles.image} />
                <Text style={{ fontWeight: 'bold' }}>{post.group.name}</Text>
                <Text>{formatDistanceToNowStrict(new Date(post.created_at))}</Text>
                <View style={{ marginLeft: 'auto' }}>
                    <Text style={styles.joinButtonText}>Join</Text>
                </View>
            </View>

            {/** Content */}
            <Text>{post.title}</Text>
            { post.image && (
            <Image source={{uri:post.image }} style={{width:'100%', aspectRatio: 4 / 3, borderRadius:15} }/>
)
            }
            { !post.image && post.description && (
                      <Text numberOfLines={4}>{post.description}</Text>
            )}
       

              {/** Footer */}
                <View style={{ flexDirection: 'row' }}>
    <View style={{ flexDirection: 'row', gap: 10 }}>
      <View style={[styles.iconBox, { flexDirection: 'row' }]}>
        <MaterialCommunityIcons name="arrow-up-bold-outline" size={19} color="black" />
        <Text style={{ fontWeight: '500', marginLeft: 5, alignSelf: 'center' }}>
          {post.upvotes}
        </Text>
      </View>
      <View style={{ width: 1, backgroundColor: '#D4D4D4', height: 14, marginHorizontal: 5 }} />
      <View style={[{ flexDirection: 'row' }, styles.iconBox]}>
        <MaterialCommunityIcons name="arrow-down-bold-outline" size={19} color="black" />
        <Text style={{ fontWeight: '500', marginLeft: 5, alignSelf: 'center' }}>
          {post.nr_of_comments}
        </Text>
      </View>
    </View>

    <View style={[{ flexDirection: 'row' }, styles.iconBox]}>
      <MaterialCommunityIcons name="comment-outline" size={19} color="black" />
    </View>

    <View style={{ marginLeft: 'auto', flexDirection: 'row', gap: 10 }}>
      <MaterialCommunityIcons name="trophy-outline" size={19} color="black" />
      <MaterialCommunityIcons name="share-outline" size={19} color="black" />
    </View>
                </View>

        </View>
    )
}

const styles = StyleSheet.create({
  joinButtonText: {
    backgroundColor: "#0d496b",
    color: "white",
    paddingVertical: 2,
    paddingHorizontal: 7,
    borderRadius: 10,
    fontWeight: "bold",
  },
  image:{
     width: 20,
     height: 20, 
     borderRadius:10,
  },
    iconBox: {
    borderWidth: 0.5,
    borderColor: '#D4D4D4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
});