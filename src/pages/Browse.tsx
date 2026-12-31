import { useState, useEffect } from "react";
import TopicRow from "../components/topic/TopicRow";
import topicRowStyles from "../components/topic/TopicRow.module.css";
import browseStyles from "./Browse.module.css";
import type {Topic, TopicData} from "@/types/types";
import { BackendUrls } from "@/misc/BackendUrls";
import Gap from "@/components/Gap";

export default function Browse(){
    const [topics, setTopics] = useState<Topic[]>([{name: "topic", id: "filler-topic"}]);

    useEffect(() => {
        loadTopics(setTopics).catch((error: unknown) => {
            console.error("Failed to load topics:", error);
        });
    }, []);

    const groupedTopics = groupTopics(topics);

    const topicRows = groupedTopics.map((topicRow) => {
        return(
            <TopicRow topics={topicRow} key={topicRow[0].id} direction={topicRowStyles.topicRowRight}></TopicRow>
        );
    });
    
    return(
        <div className={browseStyles.oceanBackground}>
            <div className="flex flex-col items-center w-full overflow-y-scroll overflow-x-hidden">
                {topicRows}
                
                <Gap></Gap>
            </div>
        </div>
    );
}

//fetch topics from backend
async function loadTopics(setTopics: Function){
    const response = await fetch(BackendUrls.topics);
    const topicData: TopicData = await response.json();

    let topics: Topic[] = []
    topicData.results.forEach((topicDatum) => {
        topics.push(topicDatum);
    })
    
    setTopics(topics);
}

// split topics into groups of 3
export function groupTopics(topics: Topic[]): Topic[][]{
    let groupedTopics: Topic[][] = []
    let topicIndex = 0;

    while(topicIndex < topics.length){
        let tempRow: Topic[] = []
        let rowItemCounter = 0;
        while(rowItemCounter < 3){
            if(topicIndex >= topics.length){
                break;
            }
            tempRow.push(topics[topicIndex])
            rowItemCounter++;
            topicIndex++;
        }
        groupedTopics.push(tempRow);
    }

    return groupedTopics;
}