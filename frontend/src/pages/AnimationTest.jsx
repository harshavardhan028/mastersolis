import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { listItem } from '../lib/motion';

export const AnimationTest = () => {
  const [items, setItems] = useState([
    { id: 1, text: 'Item 1' },
    { id: 2, text: 'Item 2' },
  ]);
  const [nextId, setNextId] = useState(3);

  const addItem = () => {
    setItems([...items, { id: nextId, text: `Item ${nextId}` }]);
    setNextId(nextId + 1);
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8 text-center"
        >
          Animation Test Page
        </motion.h1>

        <div className="space-y-8">
          {/* Button Animations Test */}
          <Card>
            <h2 className="text-2xl font-semibold mb-4">Button Animations</h2>
            <p className="text-gray-600 mb-4">Hover over these buttons to see scale animation and glow effect</p>
            <div className="flex gap-4 flex-wrap">
              <Button variant="primary">Primary Button (Hover Me!)</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="danger">Danger Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button loading variant="primary">Loading...</Button>
            </div>
          </Card>

          {/* Card Hover Test */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card hover={true}>
              <h3 className="font-semibold mb-2">Hover Card 1</h3>
              <p className="text-sm text-gray-600">Hover to see lift animation</p>
            </Card>
            <Card hover={true}>
              <h3 className="font-semibold mb-2">Hover Card 2</h3>
              <p className="text-sm text-gray-600">Shadow intensifies on hover</p>
            </Card>
            <Card hover={true}>
              <h3 className="font-semibold mb-2">Hover Card 3</h3>
              <p className="text-sm text-gray-600">Smooth scale and translate</p>
            </Card>
          </div>

          {/* List Animation Test */}
          <Card>
            <h2 className="text-2xl font-semibold mb-4">List Add/Remove Animations</h2>
            <p className="text-gray-600 mb-4">Click "Add Item" to see entry animation. Click "Remove" to see exit animation.</p>
            
            <Button onClick={addItem} className="mb-4">
              + Add Item
            </Button>

            <AnimatePresence mode="popLayout">
              {items.map(item => (
                <motion.div
                  key={item.id}
                  {...listItem}
                  layout
                  className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-2 flex justify-between items-center"
                >
                  <span className="font-medium">{item.text}</span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {items.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-500 italic"
              >
                No items. Click "Add Item" to see the animation!
              </motion.p>
            )}
          </Card>

          {/* Scale Animation Test */}
          <Card>
            <h2 className="text-2xl font-semibold mb-4">Scale Animations</h2>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-8 rounded-xl text-center font-bold cursor-pointer"
                >
                  Scale Box {i}
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Stagger Animation Test */}
          <Card>
            <h2 className="text-2xl font-semibold mb-4">Stagger Animation (Refresh to see)</h2>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="bg-green-100 border-2 border-green-300 p-4 rounded-lg text-center font-semibold"
                >
                  Box {i}
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AnimationTest;
