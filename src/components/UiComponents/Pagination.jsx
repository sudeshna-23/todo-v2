import Button from "./button/button";

const Pagination = ({ totalPages, page ,goPrev,goNext}) => {

    if (totalPages <= 1) return null;

    if(totalPages<page) {
        setPage(totalPages);
    }

    return (
        <div className="pagination">
            <Button onClick={goPrev} label="<"/>
            <p>
                {page} - {totalPages}
            </p>
            <Button onClick={goNext} label=">" />
        </div>
    );
};

export default Pagination;
