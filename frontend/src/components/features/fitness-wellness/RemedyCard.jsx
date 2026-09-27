// src/components/features/fitness-wellness/RemedyCard.jsx
import React from 'react';
import { Card } from '../../common/Card'; 

const RemedyCard = () => {
  return (
    <Card title="Daily Medicine / Home Remedy">
      <div className="space-y-4">
        <div className="flex items-center p-3 rounded-lg bg-white/30 border border-ayuGreen/30 shadow-sm">
          <span className="text-3xl mr-3">💊</span>
          <div>
            <p className="font-semibold text-ayuGrayText">Vitamin D Supplement</p>
            <p className="text-sm text-ayuMidGray">1 tablet after breakfast</p>
          </div>
          <span className="ml-auto text-ayuGreen text-lg">✓</span>
        </div>

        <div className="flex items-center p-3 rounded-lg bg-white/30 border border-ayuGreen/30 shadow-sm">
          <span className="text-3xl mr-3">🌿</span>
          <div>
            <p className="font-semibold text-ayuGrayText">Turmeric Milk</p>
            <p className="text-sm text-ayuMidGray">Before bed</p>
          </div>
          <span className="ml-auto text-ayuGreen text-lg">✓</span>
        </div>

        <div className="flex items-center p-3 rounded-lg bg-white/30 border border-red-300/30 shadow-sm">
          <span className="text-3xl mr-3">🧘‍♀️</span>
          <div>
            <p className="font-semibold text-ayuGrayText">Mindfulness Meditation</p>
            <p className="text-sm text-ayuMidGray">15 minutes daily</p>
          </div>
          <span className="ml-auto text-red-500 text-lg">✗</span> 
        </div>

      </div>
      <button className="mt-6 w-full py-2 rounded-full bg-ayuGreen text-white font-semibold hover:bg-ayuGreen/80 transition-colors">
        Update Status
      </button>
    </Card>
  );
};

export default RemedyCard;