"""
Mock data generator for T-Mobile sentiment analysis across US states.
Generates realistic sentiment data for all 50 states.
"""

import random
from datetime import datetime, timezone
from typing import Dict, List

# State reference data with population weights for tweet counts
STATES = [
    {"code": "AL", "name": "Alabama", "population_weight": 1.5},
    {"code": "AK", "name": "Alaska", "population_weight": 0.2},
    {"code": "AZ", "name": "Arizona", "population_weight": 2.2},
    {"code": "AR", "name": "Arkansas", "population_weight": 1.0},
    {"code": "CA", "name": "California", "population_weight": 12.0},
    {"code": "CO", "name": "Colorado", "population_weight": 1.8},
    {"code": "CT", "name": "Connecticut", "population_weight": 1.2},
    {"code": "DE", "name": "Delaware", "population_weight": 0.3},
    {"code": "FL", "name": "Florida", "population_weight": 6.5},
    {"code": "GA", "name": "Georgia", "population_weight": 3.3},
    {"code": "HI", "name": "Hawaii", "population_weight": 0.5},
    {"code": "ID", "name": "Idaho", "population_weight": 0.7},
    {"code": "IL", "name": "Illinois", "population_weight": 4.0},
    {"code": "IN", "name": "Indiana", "population_weight": 2.1},
    {"code": "IA", "name": "Iowa", "population_weight": 1.0},
    {"code": "KS", "name": "Kansas", "population_weight": 0.9},
    {"code": "KY", "name": "Kentucky", "population_weight": 1.5},
    {"code": "LA", "name": "Louisiana", "population_weight": 1.5},
    {"code": "ME", "name": "Maine", "population_weight": 0.4},
    {"code": "MD", "name": "Maryland", "population_weight": 1.9},
    {"code": "MA", "name": "Massachusetts", "population_weight": 2.1},
    {"code": "MI", "name": "Michigan", "population_weight": 3.0},
    {"code": "MN", "name": "Minnesota", "population_weight": 1.8},
    {"code": "MS", "name": "Mississippi", "population_weight": 1.0},
    {"code": "MO", "name": "Missouri", "population_weight": 2.0},
    {"code": "MT", "name": "Montana", "population_weight": 0.4},
    {"code": "NE", "name": "Nebraska", "population_weight": 0.6},
    {"code": "NV", "name": "Nevada", "population_weight": 1.2},
    {"code": "NH", "name": "New Hampshire", "population_weight": 0.4},
    {"code": "NJ", "name": "New Jersey", "population_weight": 2.8},
    {"code": "NM", "name": "New Mexico", "population_weight": 0.7},
    {"code": "NY", "name": "New York", "population_weight": 6.0},
    {"code": "NC", "name": "North Carolina", "population_weight": 3.3},
    {"code": "ND", "name": "North Dakota", "population_weight": 0.3},
    {"code": "OH", "name": "Ohio", "population_weight": 3.8},
    {"code": "OK", "name": "Oklahoma", "population_weight": 1.4},
    {"code": "OR", "name": "Oregon", "population_weight": 1.4},
    {"code": "PA", "name": "Pennsylvania", "population_weight": 4.0},
    {"code": "RI", "name": "Rhode Island", "population_weight": 0.3},
    {"code": "SC", "name": "South Carolina", "population_weight": 1.6},
    {"code": "SD", "name": "South Dakota", "population_weight": 0.3},
    {"code": "TN", "name": "Tennessee", "population_weight": 2.2},
    {"code": "TX", "name": "Texas", "population_weight": 9.5},
    {"code": "UT", "name": "Utah", "population_weight": 1.0},
    {"code": "VT", "name": "Vermont", "population_weight": 0.2},
    {"code": "VA", "name": "Virginia", "population_weight": 2.7},
    {"code": "WA", "name": "Washington", "population_weight": 2.4},
    {"code": "WV", "name": "West Virginia", "population_weight": 0.6},
    {"code": "WI", "name": "Wisconsin", "population_weight": 1.9},
    {"code": "WY", "name": "Wyoming", "population_weight": 0.2},
]

# Sample tweet templates
POSITIVE_TWEETS = [
    "T-Mobile 5G in {city} is blazing fast!",
    "Customer service resolved my issue quickly",
    "Best network coverage I've ever had",
    "Switched to T-Mobile and couldn't be happier",
    "5G speeds are incredible in {city}",
    "Customer support was amazing today",
    "Coverage has improved so much in my area",
]

NEUTRAL_TWEETS = [
    "Switched to T-Mobile, it's okay so far",
    "Coverage is hit or miss in my area",
    "Pricing is competitive",
    "Network is decent, nothing special",
    "Service is fine, no complaints",
]

NEGATIVE_TWEETS = [
    "Dropped calls all day in {city}",
    "Customer service wait times are too long",
    "Rural coverage is terrible",
    "5G speeds are slower than expected",
    "Having connectivity issues in {city}",
    "Customer support was unhelpful",
]

# Popular issues for AI summary
POPULAR_ISSUES = [
    "Service Outage",
    "Lag Spikes",
    "Bandwidth Issues",
    "Network Congestion",
    "Connection Drops",
    "Slow Data Speeds",
    "Coverage Gaps",
    "Signal Interference",
    "Data Throttling",
    "Roaming Problems",
    "5G Availability",
    "Tower Maintenance",
    "Peak Hour Slowdowns",
    "Rural Coverage",
    "Indoor Signal Strength",
]

# City names for tweet generation
CITIES = {
    "AL": ["Birmingham", "Montgomery", "Mobile"],
    "AK": ["Anchorage", "Fairbanks"],
    "AZ": ["Phoenix", "Tucson", "Mesa"],
    "AR": ["Little Rock", "Fayetteville"],
    "CA": ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
    "CO": ["Denver", "Colorado Springs"],
    "CT": ["Hartford", "New Haven", "Stamford"],
    "DE": ["Wilmington", "Dover"],
    "FL": ["Miami", "Tampa", "Orlando", "Jacksonville"],
    "GA": ["Atlanta", "Augusta", "Savannah"],
    "HI": ["Honolulu", "Hilo"],
    "ID": ["Boise", "Idaho Falls"],
    "IL": ["Chicago", "Springfield", "Peoria"],
    "IN": ["Indianapolis", "Fort Wayne"],
    "IA": ["Des Moines", "Cedar Rapids"],
    "KS": ["Wichita", "Kansas City", "Topeka"],
    "KY": ["Louisville", "Lexington"],
    "LA": ["New Orleans", "Baton Rouge", "Shreveport"],
    "ME": ["Portland", "Bangor"],
    "MD": ["Baltimore", "Annapolis"],
    "MA": ["Boston", "Worcester", "Springfield"],
    "MI": ["Detroit", "Grand Rapids", "Ann Arbor"],
    "MN": ["Minneapolis", "St. Paul"],
    "MS": ["Jackson", "Gulfport"],
    "MO": ["Kansas City", "St. Louis", "Springfield"],
    "MT": ["Billings", "Missoula"],
    "NE": ["Omaha", "Lincoln"],
    "NV": ["Las Vegas", "Reno"],
    "NH": ["Manchester", "Nashua"],
    "NJ": ["Newark", "Jersey City", "Trenton"],
    "NM": ["Albuquerque", "Santa Fe"],
    "NY": ["New York", "Buffalo", "Rochester", "Albany"],
    "NC": ["Charlotte", "Raleigh", "Greensboro"],
    "ND": ["Fargo", "Bismarck"],
    "OH": ["Columbus", "Cleveland", "Cincinnati"],
    "OK": ["Oklahoma City", "Tulsa"],
    "OR": ["Portland", "Eugene"],
    "PA": ["Philadelphia", "Pittsburgh", "Harrisburg"],
    "RI": ["Providence", "Warwick"],
    "SC": ["Charleston", "Columbia"],
    "SD": ["Sioux Falls", "Rapid City"],
    "TN": ["Nashville", "Memphis", "Knoxville"],
    "TX": ["Houston", "Dallas", "Austin", "San Antonio"],
    "UT": ["Salt Lake City", "Provo"],
    "VT": ["Burlington", "Montpelier"],
    "VA": ["Virginia Beach", "Richmond", "Norfolk"],
    "WA": ["Seattle", "Spokane", "Tacoma"],
    "WV": ["Charleston", "Huntington"],
    "WI": ["Milwaukee", "Madison"],
    "WY": ["Cheyenne", "Casper"],
}


def generate_happiness_score() -> float:
    """Generate realistic happiness score based on distribution strategy."""
    rand = random.random()
    
    # Top tier (15 states): 70-85
    if rand < 0.3:
        return round(random.uniform(70, 85), 1)
    # Middle tier (25 states): 55-70
    elif rand < 0.8:
        return round(random.uniform(55, 70), 1)
    # Bottom tier (10 states): 40-55
    else:
        return round(random.uniform(40, 55), 1)


def generate_tweet_count(population_weight: float) -> int:
    """Generate tweet count based on state population weight."""
    base_count = int(50 + (population_weight * 50))
    variation = random.randint(-20, 20)
    return max(50, base_count + variation)


def calculate_sentiment_counts(total: int, happiness_score: float) -> tuple:
    """Calculate positive, neutral, and negative counts based on happiness score."""
    # Convert happiness score (0-100) to positive ratio (0-1)
    positive_ratio = happiness_score / 100
    
    # Positive tweets: 40-80% based on happiness
    positive_pct = 0.4 + (positive_ratio * 0.4)
    positive_count = int(total * positive_pct)
    
    # Neutral tweets: 15-30%
    neutral_pct = random.uniform(0.15, 0.30)
    neutral_count = int(total * neutral_pct)
    
    # Negative tweets: remainder
    negative_count = total - positive_count - neutral_count
    
    # Ensure all counts are non-negative
    positive_count = max(0, positive_count)
    neutral_count = max(0, neutral_count)
    negative_count = max(0, negative_count)
    
    return positive_count, neutral_count, negative_count


def calculate_avg_sentiment(positive: int, neutral: int, negative: int) -> float:
    """Calculate average sentiment score from -1 to 1."""
    total = positive + neutral + negative
    if total == 0:
        return 0.0
    
    # Positive = 1, Neutral = 0, Negative = -1
    score = (positive * 1.0 + neutral * 0.0 + negative * -1.0) / total
    return round(score, 2)


def generate_sample_tweets(state_code: str, positive: int, neutral: int, negative: int) -> List[Dict]:
    """Generate sample tweets for a state."""
    cities = CITIES.get(state_code, ["the area"])
    city = random.choice(cities)
    
    tweets = []
    
    # Generate positive tweets
    for _ in range(min(2, positive)):
        template = random.choice(POSITIVE_TWEETS)
        text = template.format(city=city)
        tweets.append({"text": text, "sentiment": "positive"})
    
    # Generate neutral tweets
    for _ in range(min(1, neutral)):
        template = random.choice(NEUTRAL_TWEETS)
        text = template.format(city=city) if "{city}" in template else template
        tweets.append({"text": text, "sentiment": "neutral"})
    
    # Generate negative tweets
    for _ in range(min(2, negative)):
        template = random.choice(NEGATIVE_TWEETS)
        text = template.format(city=city)
        tweets.append({"text": text, "sentiment": "negative"})
    
    return tweets


def generate_trending_topics(positive: int, neutral: int, negative: int) -> List[Dict]:
    """Generate trending topics based on sentiment distribution."""
    topics = []
    
    # 5G Speed (mostly positive)
    if positive > negative:
        topics.append({
            "topic": "5G Speed",
            "sentiment": "positive",
            "count": random.randint(20, 50)
        })
    
    # Customer Service (mixed)
    topics.append({
        "topic": "Customer Service",
        "sentiment": "mixed",
        "count": random.randint(15, 40)
    })
    
    # Coverage (can be positive or negative)
    if positive > negative:
        topics.append({
            "topic": "Network Coverage",
            "sentiment": "positive",
            "count": random.randint(15, 35)
        })
    else:
        topics.append({
            "topic": "Rural Coverage",
            "sentiment": "negative",
            "count": random.randint(10, 30)
        })
    
    # Pricing (neutral)
    topics.append({
        "topic": "Pricing",
        "sentiment": "neutral",
        "count": random.randint(10, 25)
    })
    
    return topics


def generate_most_popular_issue(happiness_score: float, negative_count: int) -> str:
    """Generate the most popular issue based on sentiment."""
    # Lower happiness score or higher negative count = more likely to have issues
    # Weight the selection based on sentiment
    if happiness_score < 45 or negative_count > 50:
        # More likely to have negative issues
        negative_issues = [
            "Service Outage",
            "Lag Spikes",
            "Bandwidth Issues",
            "Network Congestion",
            "Connection Drops",
            "Slow Data Speeds",
            "Coverage Gaps",
            "Signal Interference",
            "Data Throttling",
            "Rural Coverage",
            "Tower Maintenance",
            "Peak Hour Slowdowns",
            "Indoor Signal Strength",
        ]
        return random.choice(negative_issues)
    elif happiness_score < 60:
        # Mixed issues
        mixed_issues = [
            "Network Congestion",
            "Peak Hour Slowdowns",
            "Coverage Gaps",
            "5G Availability",
            "Roaming Problems",
            "Indoor Signal Strength",
        ]
        return random.choice(mixed_issues)
    else:
        # Positive states might have minor issues or positive topics
        positive_issues = [
            "5G Availability",
            "Network Coverage",
            "Data Speeds",
            "Service Quality",
        ]
        # Still sometimes show issues even in positive states
        if random.random() < 0.3:
            return random.choice(POPULAR_ISSUES[:8])  # Some negative issues
        else:
            return random.choice(positive_issues)


def generate_state_data(state_info: Dict) -> Dict:
    """Generate complete sentiment data for a single state."""
    state_code = state_info["code"]
    state_name = state_info["name"]
    population_weight = state_info["population_weight"]
    
    # Generate core metrics
    happiness_score = generate_happiness_score()
    total_tweets = generate_tweet_count(population_weight)
    positive_count, neutral_count, negative_count = calculate_sentiment_counts(
        total_tweets, happiness_score
    )
    avg_sentiment = calculate_avg_sentiment(positive_count, neutral_count, negative_count)
    
    # Generate extended data
    sample_tweets = generate_sample_tweets(state_code, positive_count, neutral_count, negative_count)
    trending_topics = generate_trending_topics(positive_count, neutral_count, negative_count)
    most_popular_issue = generate_most_popular_issue(happiness_score, negative_count)
    
    return {
        "state_code": state_code,
        "state_name": state_name,
        "happiness_score": happiness_score,
        "total_tweets": total_tweets,
        "positive_count": positive_count,
        "neutral_count": neutral_count,
        "negative_count": negative_count,
        "avg_sentiment": avg_sentiment,
        "last_updated": datetime.now(timezone.utc).isoformat(),
        "sample_tweets": sample_tweets,
        "trending_topics": trending_topics,
        "most_popular_issue": most_popular_issue,
    }


def generate_all_states_data() -> Dict[str, Dict]:
    """Generate sentiment data for all 50 US states."""
    state_data = {}
    for state_info in STATES:
        state_data[state_info["code"]] = generate_state_data(state_info)
    return state_data


def get_summary_stats(state_data: Dict[str, Dict]) -> Dict:
    """Calculate summary statistics across all states."""
    total_tweets = sum(data["total_tweets"] for data in state_data.values())
    avg_happiness = sum(data["happiness_score"] for data in state_data.values()) / len(state_data)
    
    # Find highest and lowest states
    highest_state = max(state_data.values(), key=lambda x: x["happiness_score"])
    lowest_state = min(state_data.values(), key=lambda x: x["happiness_score"])
    
    return {
        "total_tweets_analyzed": total_tweets,
        "average_happiness_score": round(avg_happiness, 1),
        "highest_state": {
            "code": highest_state["state_code"],
            "name": highest_state["state_name"],
            "score": highest_state["happiness_score"]
        },
        "lowest_state": {
            "code": lowest_state["state_code"],
            "name": lowest_state["state_name"],
            "score": lowest_state["happiness_score"]
        },
        "states_analyzed": len(state_data),
        "last_updated": datetime.now(timezone.utc).isoformat(),
    }


