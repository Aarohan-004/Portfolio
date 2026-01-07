import { useState } from 'react';

export const Analytics = () => {
  const [analytics, setAnalytics] = useState({
    profileViews: 127,
    postImpressions: 856,
    searchAppearances: 43
  });

  const resetAnalytics = () => {
    if (window.confirm("Are you sure you want to reset all analytics to zero?")) {
      setAnalytics({
        profileViews: 0,
        postImpressions: 0,
        searchAppearances: 0
      });
    }
  };

  const incrementAnalytics = (type) => {
    setAnalytics(prev => ({
      ...prev,
      [type]: prev[type] + 1
    }));
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="h5 fw-semibold mb-0">Profile Analytics</h3>
          <button 
            className="btn btn-outline-danger btn-sm"
            onClick={resetAnalytics}
          >
            <i className="bi bi-arrow-clockwise"></i> Reset
          </button>
        </div>
        
        <div className="vstack gap-3">
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted">Profile views</span>
            <div className="d-flex align-items-center gap-2">
              <span className="fw-semibold">{analytics.profileViews}</span>
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => incrementAnalytics('profileViews')}
              >
                +1
              </button>
            </div>
          </div>
          
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted">Post impressions</span>
            <div className="d-flex align-items-center gap-2">
              <span className="fw-semibold">{analytics.postImpressions}</span>
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => incrementAnalytics('postImpressions')}
              >
                +1
              </button>
            </div>
          </div>
          
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted">Search appearances</span>
            <div className="d-flex align-items-center gap-2">
              <span className="fw-semibold">{analytics.searchAppearances}</span>
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => incrementAnalytics('searchAppearances')}
              >
                +1
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};