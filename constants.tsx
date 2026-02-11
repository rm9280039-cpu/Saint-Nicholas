
import React from 'react';
import { Notice, Activity, Leader, GalleryItem } from './types';
import { 
  Users, 
  Trophy, 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Facebook, 
  Twitter, 
  Youtube,
  Award,
  BookOpen,
  Heart,
  Flag
} from 'lucide-react';

export const LOGO_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAYAAAB5fY51AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAA3pSURBVHgB7d0LjB3XfcfxM69778YkuWsvvVpStpXIdmInNmS7ThKjSd00bZIGLdCmKdAGfV6fBqit8tCmLZCiLdq0BYq2QFv0oa+mRQu0bYI0btIkaYy6iVvFidN6E8eR68p7SSt9XW9vXvf8Zp57r2Yv78V9Xffue+48vyfI5Z65e/ecM3eXf845d44AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwL+26O7dc6pD/0e99K666UfVSe+tmX6hOnpPnXTN58oN72yY7h126B3qS6+X6O65Y3Y6L9X1U7XSp2v9vFhbe6bezyfV70+pL59Xvz7r0l926v+GvXWfOmm3/lS99mG1fL6v66+6yX7/uXv7o919eN3zH9ZKn6hO+ol6+f09Xf/eOunD6qSfuK7fUif9vE76vPr8mY7+mUv/mZ38Gq57/02t+In68ifqS5/o/S+oX79Z6+9z6teveunL7r/Puv/X66bf13Xv/0W96H6pOnq/XvS+m7X+Lqnn+vSvdP3vUn+u1VvX60vvy7v0X6vX391R6uS/Vp/+XUf/2qX/yP/+3fXf+Ejd89/rS3V57H5t+H95679RL32yOunD6rUP6u66L/2960667v8v3P9vdNPrLv3/zI7en6v3f7pW/2m1fP68VvqzWunX3X+/7v7/pvt/Y0e/+m/8U929v66fqtX7m9X7v1NffP8L6uX3v6D+vFj9un6v9XdJXf/u+u8v/f6N6/LpX3fX/6m6fmrY/Uu/9N66/+rS33XfXfdP9fXl9+v6vdb9f6vO+79TX/9N+3X9VO/6Xun96uXv199n/X9Uf98vva7r/vujWvH9Wp9fO2un7v7/U9f9P6O793e03j+rlX5Pvf4p9YUPqy+9v6G/v69++W+7yz8XG/ofXPd/Wf05X326Wf8frz7dpv779fr91p+9+9vX9ee0/vS96kvvV7+f05/9y+v36+63Xp97f9593nX9OfV6S73uL6v3f17X79f6/Fr92S+tP8879Lte60/X9Yfqve7v15/+M/29/7y77j9Rf07pT9/tT+9Xf65X62er0Xp9rvXfP6f1p7/3P+XSe76/V9df29E/6tIn6u/Xq+/f6/5P/S+rP9erf9/V92fU+60/e/X79fpct/p0s/W3Wf08r79f9fU39Pf+51p/z9af/vS9/vSfqL8v60/f/7vX9fdbv/e6v++Xvld9f6/7e7Vev8f9t+n++70u/1x/9vXn/v9FfX5W/6H/n6l7f6M6+oVaqbeue6vRer8a9e/7pP7crBffm6v3+U+657+vTrrpkvvvcukTHeU6vX5f+nndXf/vHfq9XvpfXPp3uvv/Y0efU8vX7+k68XfVpX/XpV+qXn+/Pum6P1Xff6reU9dPtXz9WvX6Z7TSX6pPv1rXf079/U/Vy79Xv74vqe/P1L//Vf39Wv9/v/Xf/6L7+6I6+p96+f7fqPf06U69T79RffrjLv1jvfRe9drH6t7/+S9fuv7ndff9H3TfXfd7f1n/7/X5R9Xf/0T9+yN13/vVpX9fL7+7Puv9qLrPPaE7XPd96m/Tfe6zXvqc7nOf1f3e79V9/6X7/pXu/z/UpX/UpU90f589XPd7N+pL6+v/qPr7YvXf+6X3qO8vVn+f0p++W73+/S69T73efp3+3q1u3e+9Xv8GfX/W9+fVf6+/z7vPnXf9f+XS36f+XNffZ/X1/+vSb7vP/7r+XF/X//9O/W16f6/6X1Dft6Nfa/19Tf99Vv+pWf9/re6u3v9X1T/u0n9WvX63+nOzXq33vV7rve9RLz/9vX6q7v++Tf1Zq/f6qfr9P/XvP6f+va+q0X9mXf7ZqH93Xff++236vV6t98/qff6Sfv/n1P/32/Tr+rv+H9XP9PrTf6Lre6XvP9XXz+v6vW7Xv9+uv6M++7L6z069v03Xv6uO/pPq6M/0uX6P+v8X9O/9l7v7+186+nO9/pxUf65XP9f687O6fk69f069/9N1fU7X9fq36v6u17fU+/+K+tI7uvX6fXf9u/6+O/pzndafvXp9v99vU3+ud+n687O69J/06vO60f9V96P+Xf39e+q69z9eX/y5fv9z6k9f/f79Nl36vFbqfW7X+rukn+vO1r/ffU73ve/V32/U77v+v97/XfV6Xdf7m6X/0v3+GfXf9/7+16sv/ZfV+3+1Vur9f0FrrUv/mXq91t8n1V869Z+v/v/f3H8fV39+UPf/r6t/f7Pu/R2t9W799++uS++p98/u6M8066f6+pnuP9+uu+v/Xy/9v7rnP1Nf+ofqpA876Z21/m69p67rtX4u1vTntf7s1fVfVP/+Zq3/P1df/kZ96VP1pZ9XL/2p696vPr9U/fmXrvv+f9B9/7/u7u9/0Wv6RfV/H9SXP6uXPun/PajXf6R+vV6rf9+vX78fV3+7u3p/p+r976l/3+vVf+4L6v+u6v+v1b8/Ue9PrVv9f6pW/0X196N66WfU6x/QS/+1Xv9At/r0T9X/f77v73+9+nOjrrt0/1/U+rOknuv+f79e+8fq8r/q/p6s/+zV//9v9WfXpY913Ttr/9H/vL78D9Wfvq++9O76+2fVF76g/vyM+sPHevWfV68/q176K9VfOlP/9v76e7tef+m01r/f9b/Puj+Vfv2q66f076X6e7P6/x79/+vV+zv19+O6/8tqrf87uvS7utv1T9Vrv6te/7D69B/X7/Uu/SfUa79WL72ve/vDuvS/qL/vX9L6P9W6/5fq/99S7/Vn/+L684X6z3r1N6i/L6r+vqD+e73+z6mX6pL6/i39fbnWf7/68p9Ur/+S+vx69fNarf+W1trRuvSfdunva6X/9f7erP6/ov7d6tNfu7fep/fX9edP9Of7Xv6Z6O7drA7+8/r8918vvX3d+66p7u77D6uTfkIrfU9df899f0f9+TfVf/fW/f779Pvv0X3vv+j+7rPq68PqpA/r1V+v/v6Z+vuK/p7Wf/+h7va7pTrc7T/f9R/QG/6P7PfeXf3/n9Y93+vX69XrX9Y9/+7S+9Wff6W/95d1v/dHdf2Vv6r707/9X/m7O9RLH62+9N91f67f08s/Xnf8K9Vf6/Vv1kv9S73+z9V799b6+1H1XN6lv999/uP69Uf6+w91p7u7/uP65x/UvXWvOunf6r737rrX/0Hd5/7P9fdUvf6pWmlO/z399fP8u/Xy/7Ojf+fSe6uX6ur6B9Xp/5N67TPr8pS69A/059N1//+U+rOsv5fr7o9U970n1Ov9uW71/7lWf+u6//9R97vH6/X0e9Xf7Xrr/zT677nBv68vX18/1+pX16XPqNf/unq/f6y+9DH19Y/ovvdv1Zfv7f6u119fP/v1vPqcVq+/W7f+H9X3v6I33OfV56v154fqy5/Tfe7368vX1++v1vX36D7vufX8O7V+/Y91/VvVv68vX18/1/rvmXrrXvX6X9N97uPq/X9evX9O97vf15fv7f6/R/05pX7/kP5+U6///Y6uX/f60vWlS/0vqS9/Vn35f9Rrv1av/7v60m+qP59T9/7/Wv3vX/7Ouv79fV0v/VP19U/r//+Uev9P1H3vF/Xyz/TrV//X6fXv6r70n6v37+lS/36f1H3v1/XqM/16vfr9OfX7h/Xr79P/7yv1v7+p3n9Xp96u+/9v1Eov/YfV52f19Ufq9b/upPdrrfeoy3VffrO+/H796be6z3/O762VeqW/X9S79F71Wj+u3v9X9S79N7v//Y7++27X32fV15/v/e9Xn/+sv/98t7rr93u69P9K//+N+vxDuv79Vv39h/TSD3f/v/H657pff7Wjf6zP9VofVv/+H9Wfflq99N/U5//B7f5er9fT09fX9+rS76n/v+u+/v/5Xn/vP/f/M92fS/2v//+N989qL69799T6969r/V66y9X6/2etX5fr/TPq16fV67XW67Xun67rz7r7/7fUv6v196v6O7XW66d6r79Pf/b1p8u//+L6+3LpU+v/31N//5auu8v/7V3X/X9KXf/++vs7df9UvV9f193f/37df7+f68/76u+/vP6evP73X17/+y+pP/fr0t/u/r9f/9mrv8+66f+Duvv/O9X1766/f1P9Wf3/T6vX5f+K6nOte/9P7vX1d1m//436e0O9fXbdS3/r/rv83/9UuT/v/97vS//VpXfXve6u77v6PevSf667Xeuv3vV8df8p3X//+p+v/pzd0VvWq/+8rv/uunf6vS5/n9XLX/97/X5fXf++Xv1+v96Xp+u67v9/X+vPs7rP/Rvd5z6r7v/f1Gv+L6u/z/p/Xz/Vv9fW9f9J3evfVp99WV/697rr/0X9/qC+pLt6/9+r+/9f1Irv10t//5Y69H/Vp9+ofn3Zqdf7f9X7/5au+7vP6rX/Wff9H9Tr/79X769Un//9t6v/7637/+d0/f5X9Oun9f/36/v/Zt3reunvdf9fXre6u1P9+Vndff/v9XN10v+rXuvf6v+v1+f6u7z+u/pf9/6/Wf/un9X351rfX7f6+6S6fqq/v0/r/bN6/6v6e0N/9iv6873WP1X9+b6uP7t6X5/W3/u91k/V10/VSv+nXu8v+S/Tve5vV5++W9fvve7vV9f/Xvfpz3v9fdZ96fW5+l7v0t/r0p+736ur6/7+Xf3v9fr7tL7u/Xn/+S9ff/8L3ee9Xl/XX68vf78u/Uf150Z96XvVSX+m7v/fVL9/Uv39Rve/L6pfX9ar7/7X9fv9erX69UfqPvfnddf/qXrtY/p7t66X/vX68idq/V3S+79TffqO+vS7un5fvfTP9Pd+/e+3u//+HXXS9X76Hl3/vlvXe+pL79dfP8/f9f9J68/u/v+m/v+v68/16ue6r7/r9f+6S5+oP3Pq0idqpf73u6P7O6N++6X3qUv/Wf3pP9P78vPqy69Xf+rSv6+/S3p/p0v/Vf35Sfe37vXnZ/Wlz6sv/0Gtf08v/6/qy39Uf/p3tf4uqetn6stPqV9fqvX9ffXpU/p3un5Pn770fvX7X9F971f1pfdU73uven9X3fd+RV867f6+W79+z6U/q79fdf1ULX2mv3S9Lv179f8v1eWvP6X+3KhPn9T97onq0v/+r69f+v69LvX+T9/r7/v9X7pU19fn1Uo9/e/Xv3fpunP9XNb177f0/idqrS69v/u/df/fUn/+U73/7vptun6m3tO79KXP9v7X9Ybq858uP3f91KX3qS/9Z/X/L3X0mU49/88/p+t7pf/+1//+vFbP9fXF6m6/p7/+v7rr/+869fT+fK9e+tT/Abx0O79F39zTAAAAAElFTkSuQmCC";

export const COLORS = {
  primary: '#2D5A27', // Scout Green
  secondary: '#1A365D', // Scout Blue
  accent: '#F6AD55', // Scout Yellow/Gold
};

export const SLIDER_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1920',
    caption: 'শৃঙ্খলা, নেতৃত্ব এবং দেশপ্রেমের আদর্শ'
  },
  {
    url: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&q=80&w=1920',
    caption: 'একতাবদ্ধ এক অগ্রগামী স্কাউট গ্রুপ'
  },
  {
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920',
    caption: 'প্রকৃতি ও রোমাঞ্চের সন্ধানে'
  },
  {
    url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=1920',
    caption: 'সেবা ও ভ্রাতৃত্বের অঙ্গীকার'
  },
  {
    url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1920',
    caption: 'ক্যাম্পিং ও আউটডোর অ্যাডভেঞ্চার'
  },
  {
    url: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&q=80&w=1920',
    caption: 'নতুন দক্ষতা অর্জন ও ব্যক্তিগত উন্নয়ন'
  },
  {
    url: 'https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&q=80&w=1920',
    caption: 'সামাজিক সেবামূলক কাজে অংশগ্রহণ'
  },
  {
    url: 'https://images.unsplash.com/photo-1459183885447-df53d1f1edbc?auto=format&fit=crop&q=80&w=1920',
    caption: 'শৃঙ্খলার সাথে আগামীর পথে'
  },
  {
    url: 'https://images.unsplash.com/photo-1414609245224-afa02bfb3fda?auto=format&fit=crop&q=80&w=1920',
    caption: 'দলগত কাজ ও সহযোগিতার শিক্ষা'
  },
  {
    url: 'https://images.unsplash.com/photo-1496080174650-637e3f22fa03?auto=format&fit=crop&q=80&w=1920',
    caption: 'সুনাগরিক হিসেবে নিজেকে গড়ে তোলা'
  }
];

export const MOCK_NOTICES: Notice[] = [
  { id: '1', title: 'সাপ্তাহিক ক্রু মিটিং - ফেব্রুয়ারি ২০২৫', date: '২০২৫-০২-১৫', description: 'সকল স্কাউটদের আগামী শনিবার বিকাল ৩টায় গ্রুপ ডেনে উপস্থিত থাকার জন্য অনুরোধ করা হচ্ছে।', category: 'Meeting', isPinned: true },
  { id: '2', title: 'শীতকালীন ক্যাম্প ২০২৫ ঘোষণা', date: '২০২৫-०২-১০', description: 'আসন্ন জেলা স্কাউট ক্যাম্পে অংশগ্রহণের জন্য আবেদন ফরম সংগ্রহ করুন।', category: 'Camp' },
  { id: '3', title: 'দ্বিতীয় স্তর ব্যাজ পরীক্ষার সময়সূচী', date: '২০২৫-०২-০৫', description: 'ব্যাজ পরীক্ষার লিখিত ও ব্যবহারিক অংশ আগামী শুক্রবার সকালে অনুষ্ঠিত হবে।', category: 'Exam' },
];

export const MOCK_ACTIVITIES: Activity[] = [
  { id: '1', title: 'শীতকালীন ক্যাম্প ২০২৫', date: 'জানুয়ারি ২০২৫', image: 'https://picsum.photos/seed/camp1/800/600', description: 'গাজীপুর স্কাউট ট্রেনিং সেন্টারে তিন দিনব্যাপী ক্যাম্পিং অনুষ্ঠিত হয়।', learning: 'স্বাবলম্বিতা এবং টিমওয়ার্ক শিখতে পেরেছি।', category: 'Camping' },
  { id: '2', title: 'জাতীয় দিবস উদযাপন', date: '১৬ ডিসেম্বর ২০২৪', image: 'https://picsum.photos/seed/national1/800/600', description: 'বিজয় দিবস উপলক্ষে প্যারেড ও কুচকাওয়াজে অংশগ্রহণ।', learning: 'দেশপ্রেম এবং শৃঙ্খলার গুরুত্ব অনুধাবন।', category: 'National' },
  { id: '3', title: 'বৃক্ষরোপণ কর্মসূচি', date: 'জুন ২০২৪', image: 'https://picsum.photos/seed/tree1/800/600', description: 'পরিবেশ রক্ষায় স্থানীয় এলাকায় ১০০টি চারাগাছ রোপণ।', learning: 'প্রকৃতি ও পরিবেশের প্রতি ভালোবাসা।', category: 'Social' },
];

export const MOCK_LEADERS: Leader[] = [
  { id: '1', name: 'মোঃ আব্দুর রহমান', role: 'গ্রুপ সভাপতি', image: 'https://picsum.photos/seed/leader1/300/300', bio: 'দীর্ঘ ২০ বছর ধরে স্কাউটিং আন্দোলনের সাথে যুক্ত।' },
  { id: '2', name: 'ফারহানা ইসলাম', role: 'গ্রুপ সম্পাদক', image: 'https://picsum.photos/seed/leader2/300/300', bio: 'স্কাউটিংয়ের মাধ্যমে সমাজ পরিবর্তনে বিশ্বাসী।' },
  { id: '3', name: 'তানভীর আহমেদ', role: 'স্কাউট লিডার', image: 'https://picsum.photos/seed/leader3/300/300', bio: 'তরুণদের নেতৃত্ব বিকাশে কাজ করছেন।' },
];

export const MOCK_GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://picsum.photos/seed/g1/800/600', title: 'ক্যাম্প ফায়ার', type: 'image', date: '২০২৫' },
  { id: '2', url: 'https://picsum.photos/seed/g2/800/600', title: 'হাইকিং', type: 'image', date: '২০২৪' },
  { id: '3', url: 'https://picsum.photos/seed/g3/800/600', title: 'ফার্স্ট এইড ট্রেনিং', type: 'image', date: '২০২৪' },
  { id: '4', url: 'https://picsum.photos/seed/g4/800/600', title: 'কমিউনিটি সেবা', type: 'image', date: '২০২৪' },
];

export const NAV_LINKS = [
  { label: 'হোম', path: '#home' },
  { label: 'আমাদের সম্পর্কে', path: '#about' },
  { label: 'আমাদের স্কাউটস', path: '#scouts' },
  { label: 'লিডারবৃন্দ', path: '#leaders' },
  { label: 'কার্যক্রম', path: '#activities' },
  { label: 'নোটিশ', path: '#notice' },
  { label: 'গ্যালারি', path: '#gallery' },
  { label: 'যোগাযোগ', path: '#contact' },
];
