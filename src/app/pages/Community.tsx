import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  MessageSquare, 
  ArrowBigUp, 
  ArrowBigDown, 
  Plus, 
  User, 
  ShieldCheck, 
  MoreHorizontal,
  X,
  Send
} from "lucide-react";
import { toast } from "sonner";

interface Post {
  id: string;
  author: string;
  isAnonymous: boolean;
  isExpert?: boolean;
  content: string;
  votes: number;
  replies: number;
  time: string;
}

interface Reply {
  id: string;
  author: string;
  isAnonymous: boolean;
  isExpert?: boolean;
  content: string;
  votes: number;
  time: string;
}

const MOCK_REPLIES: Record<string, Reply[]> = {
  "1": [
    {
      id: "r1",
      author: "Dr. Arvind Gupta",
      isAnonymous: false,
      isExpert: true,
      content: "It's safe as long as you maintain a gap. We specifically formulate the Metabolic Reset to avoid major interactions.",
      votes: 12,
      time: "1h ago"
    },
    {
      id: "r2",
      author: "Sarah K.",
      isAnonymous: false,
      content: "I've been doing both for 2 weeks now. No issues so far!",
      votes: 5,
      time: "45m ago"
    }
  ],
  "2": [
    {
      id: "r3",
      author: "John Doe",
      isAnonymous: false,
      content: "Does this apply to morning doses too?",
      votes: 2,
      time: "3h ago"
    }
  ]
};

const MOCK_POSTS: Post[] = [
  {
    id: "1",
    author: "Anonymous",
    isAnonymous: true,
    content: "Has anyone tried the Allopathy doses with Ayurvedic herbs? I'm worried about cross-reactions during my metabolic reset.",
    votes: 42,
    replies: 12,
    time: "2h ago"
  },
  {
    id: "2",
    author: "Dr. Sarah Miller",
    isAnonymous: false,
    isExpert: true,
    content: "Make sure to take your Ayurvedic herbs at least 2 hours apart from Allopathy medicines. This helps in better absorption of both.",
    votes: 89,
    replies: 5,
    time: "4h ago"
  },
  {
    id: "3",
    author: "Mike Johnson",
    isAnonymous: false,
    content: "Starting Week 3 today! Feeling much more energetic. The diet plan is really working for me.",
    votes: 15,
    replies: 2,
    time: "6h ago"
  }
];

export function Community() {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [isPosting, setIsPosting] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedPostForReplies, setSelectedPostForReplies] = useState<Post | null>(null);

  const handlePost = () => {
    if (!newPostContent.trim()) return;
    const newPost: Post = {
      id: Math.random().toString(),
      author: isAnonymous ? "Anonymous" : "John Doe",
      isAnonymous,
      content: newPostContent,
      votes: 0,
      replies: 0,
      time: "Just now"
    };
    setPosts([newPost, ...posts]);
    setNewPostContent("");
    setIsPosting(false);
    toast.success("Post shared with the community!");
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      {/* Community Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-100 sticky top-0 z-0 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-2xl">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search discussions..." 
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>
      </div>

      <div className="p-4 space-y-4 pb-24">
        {posts.map((post) => (
          <motion.div 
            layout
            key={post.id} 
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${post.isExpert ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                  {post.isAnonymous ? <User size={14} /> : post.isExpert ? <ShieldCheck size={14} /> : <User size={14} />}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-slate-900">{post.author}</span>
                    {post.isExpert && <span className="text-[10px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Expert</span>}
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">{post.time}</span>
                </div>
              </div>
              <button className="text-slate-300">
                <MoreHorizontal size={18} />
              </button>
            </div>

            <p className="text-slate-700 text-sm leading-relaxed">
              {post.content}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-50">
              <div className="flex items-center gap-1 bg-slate-50 rounded-xl px-1">
                <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                  <ArrowBigUp size={20} />
                </button>
                <span className="text-xs font-bold text-slate-600 min-w-[20px] text-center">{post.votes}</span>
                <button className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                  <ArrowBigDown size={20} />
                </button>
              </div>
              
              <button 
                onClick={() => setSelectedPostForReplies(post)}
                className="flex items-center gap-2 text-slate-400 text-xs font-semibold px-4 py-2 hover:bg-slate-50 rounded-xl transition-colors"
              >
                <MessageSquare size={16} />
                {post.replies} Replies
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Replies Modal */}
      <AnimatePresence>
        {selectedPostForReplies && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="w-full bg-white rounded-t-[3rem] p-6 max-w-md mx-auto h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between mb-6 shrink-0">
                <h2 className="text-xl font-bold text-slate-900">Discussion</h2>
                <button onClick={() => setSelectedPostForReplies(null)} className="p-2 bg-slate-100 rounded-full text-slate-500">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-6 pb-6 scrollbar-hide">
                {/* Original Post in Modal */}
                <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center ${selectedPostForReplies.isExpert ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>
                      <User size={12} />
                    </div>
                    <span className="text-xs font-bold text-slate-900">{selectedPostForReplies.author}</span>
                  </div>
                  <p className="text-sm text-slate-700">{selectedPostForReplies.content}</p>
                </div>

                <div className="h-px bg-slate-100 mx-2" />

                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Replies ({MOCK_REPLIES[selectedPostForReplies.id]?.length || 0})</h3>
                  
                  {MOCK_REPLIES[selectedPostForReplies.id] ? (
                    MOCK_REPLIES[selectedPostForReplies.id].map((reply) => (
                      <div key={reply.id} className="space-y-2 px-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${reply.isExpert ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                              <User size={10} />
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-slate-900">{reply.author}</span>
                              {reply.isExpert && <span className="text-[8px] bg-blue-600 text-white px-1 py-0.5 rounded-full font-bold uppercase">Expert</span>}
                            </div>
                            <span className="text-[10px] text-slate-400">• {reply.time}</span>
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 pl-8 leading-relaxed">
                          {reply.content}
                        </p>
                        <div className="pl-8 flex items-center gap-3">
                           <button className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                             <ArrowBigUp size={14} /> {reply.votes}
                           </button>
                           <button className="text-[10px] font-bold text-blue-600">Reply</button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-sm text-slate-400 italic">No replies yet. Be the first to answer!</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Reply Input */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3 shrink-0">
                <input 
                  type="text" 
                  placeholder="Add a reply..." 
                  className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm outline-none focus:border-blue-500 transition-all"
                />
                <button className="p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100">
                  <Send size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsPosting(true)}
        className="fixed bottom-24 right-8 w-14 h-14 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-10"
      >
        <Plus size={28} />
      </button>

      {/* New Post Overlay */}
      <AnimatePresence>
        {isPosting && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="w-full bg-white rounded-t-[3rem] p-6 max-w-md mx-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Ask Community</h2>
                <button onClick={() => setIsPosting(false)} className="p-2 bg-slate-100 rounded-full text-slate-500">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <textarea 
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="What's on your mind? Share your health journey..."
                  className="w-full h-40 bg-slate-50 border border-slate-100 rounded-[2rem] p-5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all resize-none"
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={isAnonymous}
                        onChange={() => setIsAnonymous(!isAnonymous)}
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                    </label>
                    <span className="text-xs font-bold text-slate-500">Post Anonymously</span>
                  </div>
                  
                  <button 
                    onClick={handlePost}
                    disabled={!newPostContent.trim()}
                    className="bg-blue-600 disabled:opacity-50 text-white font-bold px-8 py-3 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95"
                  >
                    Post
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}