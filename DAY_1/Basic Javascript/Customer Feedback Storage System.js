var feedbackDatabase = [];

function submitFeedback(customerId, customerName, rating, comments) {
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    
    var hours = String(now.getHours()).padStart(2, '0');
    var minutes = String(now.getMinutes()).padStart(2, '0');
    var seconds = String(now.getSeconds()).padStart(2, '0');
    var formattedTimestamp = year + "-" + month + "-" + day + ", " + hours + ":" + minutes + ":" + seconds;
    
    var feedbackEntry = {
        feedbackId: "FB-" + (feedbackDatabase.length + 1),
        customerId: customerId,
        customerName: customerName,
        rating: rating,
        comments: comments,
        timestamp: formattedTimestamp
    };
    console.log(feedbackEntry);
    feedbackDatabase.push(feedbackEntry);
    return "Feedback recorded. Current count: " + feedbackDatabase.length;
}

console.log(submitFeedback(1, "Alice", 5, "Amazing service! Fast delivery."));